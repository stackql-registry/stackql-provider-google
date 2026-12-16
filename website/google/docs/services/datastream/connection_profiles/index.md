--- 
title: connection_profiles
hide_title: false
hide_table_of_contents: false
keywords:
  - connection_profiles
  - datastream
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the connection_profiles resource in the google datastream service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>connection_profiles</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="connection_profiles" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.datastream.connection_profiles" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. Identifier. The resource's name.</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a BigQuery destination. (id: BigQueryProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The create time of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="dataverseProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a Dataverse source. (id: DataverseProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Display name.</td>
</tr>
<tr>
    <td><CopyableCode code="forwardSshConnectivity" /></td>
    <td><code>object</code></td>
    <td>Forward SSH tunnel connectivity. (id: ForwardSshTunnelConnectivity)</td>
</tr>
<tr>
    <td><CopyableCode code="gcsProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a Cloud Storage destination. (id: GcsProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels.</td>
</tr>
<tr>
    <td><CopyableCode code="mongodbProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a MongoDB source. (id: MongodbProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="mysqlProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a MySQL source. (id: MysqlProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="oracleProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to an Oracle source. (id: OracleProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="postgresqlProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a PostgreSQL source or destination. (id: PostgresqlProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="privateConnectivity" /></td>
    <td><code>object</code></td>
    <td>Private connectivity. (id: PrivateConnectivity)</td>
</tr>
<tr>
    <td><CopyableCode code="salesforceMarketingCloudProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a Salesforce Marketing Cloud source. (id: SalesforceMarketingCloudProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="salesforceProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a Salesforce source. (id: SalesforceProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceNowProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a ServiceNow source. (id: ServiceNowProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="spannerProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a Spanner source. (id: SpannerProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="sqlServerProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a SQLServer source. (id: SqlServerProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="staticServiceIpConnectivity" /></td>
    <td><code>object</code></td>
    <td>Static Service IP connectivity. (id: StaticServiceIpConnectivity)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The update time of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="workdayProfile" /></td>
    <td><code>object</code></td>
    <td>Optional. Profile for connecting to a Workday source. (id: WorkdayProfile)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. Identifier. The resource's name.</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a BigQuery destination. (id: BigQueryProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The create time of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="dataverseProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a Dataverse source. (id: DataverseProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Display name.</td>
</tr>
<tr>
    <td><CopyableCode code="forwardSshConnectivity" /></td>
    <td><code>object</code></td>
    <td>Forward SSH tunnel connectivity. (id: ForwardSshTunnelConnectivity)</td>
</tr>
<tr>
    <td><CopyableCode code="gcsProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a Cloud Storage destination. (id: GcsProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels.</td>
</tr>
<tr>
    <td><CopyableCode code="mongodbProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a MongoDB source. (id: MongodbProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="mysqlProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a MySQL source. (id: MysqlProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="oracleProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to an Oracle source. (id: OracleProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="postgresqlProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a PostgreSQL source or destination. (id: PostgresqlProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="privateConnectivity" /></td>
    <td><code>object</code></td>
    <td>Private connectivity. (id: PrivateConnectivity)</td>
</tr>
<tr>
    <td><CopyableCode code="salesforceMarketingCloudProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a Salesforce Marketing Cloud source. (id: SalesforceMarketingCloudProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="salesforceProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a Salesforce source. (id: SalesforceProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceNowProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a ServiceNow source. (id: ServiceNowProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="spannerProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a Spanner source. (id: SpannerProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="sqlServerProfile" /></td>
    <td><code>object</code></td>
    <td>Profile for connecting to a SQLServer source. (id: SqlServerProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="staticServiceIpConnectivity" /></td>
    <td><code>object</code></td>
    <td>Static Service IP connectivity. (id: StaticServiceIpConnectivity)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The update time of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="workdayProfile" /></td>
    <td><code>object</code></td>
    <td>Optional. Profile for connecting to a Workday source. (id: WorkdayProfile)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connection_profiles_id"><code>connection_profiles_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Use this method to get details about a connection profile.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Use this method to list connection profiles created in a project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-connection_profile_id"><code>connection_profile_id</code></a>, <a href="#parameter-force"><code>force</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Use this method to create a connection profile in a project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connection_profiles_id"><code>connection_profiles_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Use this method to update the parameters of a connection profile.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connection_profiles_id"><code>connection_profiles_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Use this method to delete a connection profile.</td>
</tr>
<tr>
    <td><a href="#discover"><CopyableCode code="discover" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Use this method to discover a connection profile. The discover API call exposes the data objects and metadata belonging to the profile. Typically, a request returns children data objects of a parent data object that's optionally supplied in the request.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-connection_profiles_id">
    <td><CopyableCode code="connection_profiles_id" /></td>
    <td><code>string</code></td>
    <td> (wire: connectionProfilesId)</td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-connection_profile_id">
    <td><CopyableCode code="connection_profile_id" /></td>
    <td><code>string</code></td>
    <td> (wire: connectionProfileId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Use this method to get details about a connection profile.

```sql
SELECT
name,
bigqueryProfile,
createTime,
dataverseProfile,
displayName,
forwardSshConnectivity,
gcsProfile,
labels,
mongodbProfile,
mysqlProfile,
oracleProfile,
postgresqlProfile,
privateConnectivity,
salesforceMarketingCloudProfile,
salesforceProfile,
satisfiesPzi,
satisfiesPzs,
serviceNowProfile,
spannerProfile,
sqlServerProfile,
staticServiceIpConnectivity,
updateTime,
workdayProfile
FROM google.datastream.connection_profiles
WHERE locations_id = '{{ locations_id }}' -- required
AND connection_profiles_id = '{{ connection_profiles_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Use this method to list connection profiles created in a project and location.

```sql
SELECT
name,
bigqueryProfile,
createTime,
dataverseProfile,
displayName,
forwardSshConnectivity,
gcsProfile,
labels,
mongodbProfile,
mysqlProfile,
oracleProfile,
postgresqlProfile,
privateConnectivity,
salesforceMarketingCloudProfile,
salesforceProfile,
satisfiesPzi,
satisfiesPzs,
serviceNowProfile,
spannerProfile,
sqlServerProfile,
staticServiceIpConnectivity,
updateTime,
workdayProfile
FROM google.datastream.connection_profiles
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Use this method to create a connection profile in a project and location.

```sql
INSERT INTO google.datastream.connection_profiles (
data__bigqueryProfile,
data__dataverseProfile,
data__displayName,
data__forwardSshConnectivity,
data__gcsProfile,
data__labels,
data__mongodbProfile,
data__mysqlProfile,
data__oracleProfile,
data__postgresqlProfile,
data__privateConnectivity,
data__salesforceMarketingCloudProfile,
data__salesforceProfile,
data__serviceNowProfile,
data__spannerProfile,
data__sqlServerProfile,
data__staticServiceIpConnectivity,
data__workdayProfile,
locations_id,
projectsId,
connection_profile_id,
force,
request_id,
validate_only
)
SELECT 
'{{ bigqueryProfile }}',
'{{ dataverseProfile }}',
'{{ displayName }}',
'{{ forwardSshConnectivity }}',
'{{ gcsProfile }}',
'{{ labels }}',
'{{ mongodbProfile }}',
'{{ mysqlProfile }}',
'{{ oracleProfile }}',
'{{ postgresqlProfile }}',
'{{ privateConnectivity }}',
'{{ salesforceMarketingCloudProfile }}',
'{{ salesforceProfile }}',
'{{ serviceNowProfile }}',
'{{ spannerProfile }}',
'{{ sqlServerProfile }}',
'{{ staticServiceIpConnectivity }}',
'{{ workdayProfile }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ connection_profile_id }}',
'{{ force }}',
'{{ request_id }}',
'{{ validate_only }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: connection_profiles
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the connection_profiles resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the connection_profiles resource.
    - name: bigqueryProfile
      value: "{{ bigqueryProfile }}"
      description: |
        Profile for connecting to a BigQuery destination.
    - name: dataverseProfile
      description: |
        Profile for connecting to a Dataverse source.
      value:
        environmentUrl: "{{ environmentUrl }}"
        oauthClientCredentials:
          clientId: "{{ clientId }}"
          clientSecret:
            rawValue: "{{ rawValue }}"
            secretVersion: "{{ secretVersion }}"
        tenantId: "{{ tenantId }}"
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. Display name.
    - name: forwardSshConnectivity
      description: |
        Forward SSH tunnel connectivity.
      value:
        hostname: "{{ hostname }}"
        password: "{{ password }}"
        port: {{ port }}
        privateKey: "{{ privateKey }}"
        username: "{{ username }}"
    - name: gcsProfile
      description: |
        Profile for connecting to a Cloud Storage destination.
      value:
        bucket: "{{ bucket }}"
        rootPath: "{{ rootPath }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Labels.
    - name: mongodbProfile
      description: |
        Profile for connecting to a MongoDB source.
      value:
        additionalOptions: "{{ additionalOptions }}"
        hostAddresses:
          - hostname: "{{ hostname }}"
            port: {{ port }}
        password: "{{ password }}"
        replicaSet: "{{ replicaSet }}"
        secretManagerStoredPassword: "{{ secretManagerStoredPassword }}"
        srvConnectionFormat: "{{ srvConnectionFormat }}"
        sslConfig:
          caCertificate: "{{ caCertificate }}"
          caCertificateSet: {{ caCertificateSet }}
          clientCertificate: "{{ clientCertificate }}"
          clientCertificateSet: {{ clientCertificateSet }}
          clientKey: "{{ clientKey }}"
          clientKeySet: {{ clientKeySet }}
          secretManagerStoredClientKey: "{{ secretManagerStoredClientKey }}"
        standardConnectionFormat:
          directConnection: {{ directConnection }}
        username: "{{ username }}"
    - name: mysqlProfile
      description: |
        Profile for connecting to a MySQL source.
      value:
        hostname: "{{ hostname }}"
        password: "{{ password }}"
        port: {{ port }}
        secretManagerStoredPassword: "{{ secretManagerStoredPassword }}"
        sslConfig:
          caCertificate: "{{ caCertificate }}"
          caCertificateSet: {{ caCertificateSet }}
          clientCertificate: "{{ clientCertificate }}"
          clientCertificateSet: {{ clientCertificateSet }}
          clientKey: "{{ clientKey }}"
          clientKeySet: {{ clientKeySet }}
        username: "{{ username }}"
    - name: oracleProfile
      description: |
        Profile for connecting to an Oracle source.
      value:
        connectionAttributes: "{{ connectionAttributes }}"
        databaseService: "{{ databaseService }}"
        hostname: "{{ hostname }}"
        oracleAsmConfig:
          asmService: "{{ asmService }}"
          connectionAttributes: "{{ connectionAttributes }}"
          hostname: "{{ hostname }}"
          oracleSslConfig:
            caCertificate: "{{ caCertificate }}"
            caCertificateSet: {{ caCertificateSet }}
            serverCertificateDistinguishedName: "{{ serverCertificateDistinguishedName }}"
          password: "{{ password }}"
          port: {{ port }}
          secretManagerStoredPassword: "{{ secretManagerStoredPassword }}"
          username: "{{ username }}"
        oracleSslConfig:
          caCertificate: "{{ caCertificate }}"
          caCertificateSet: {{ caCertificateSet }}
          serverCertificateDistinguishedName: "{{ serverCertificateDistinguishedName }}"
        password: "{{ password }}"
        port: {{ port }}
        secretManagerStoredPassword: "{{ secretManagerStoredPassword }}"
        username: "{{ username }}"
    - name: postgresqlProfile
      description: |
        Profile for connecting to a PostgreSQL source or destination.
      value:
        database: "{{ database }}"
        hostname: "{{ hostname }}"
        password: "{{ password }}"
        port: {{ port }}
        secretManagerStoredPassword: "{{ secretManagerStoredPassword }}"
        sslConfig:
          serverAndClientVerification:
            caCertificate: "{{ caCertificate }}"
            clientCertificate: "{{ clientCertificate }}"
            clientKey: "{{ clientKey }}"
            serverCertificateHostname: "{{ serverCertificateHostname }}"
          serverVerification:
            caCertificate: "{{ caCertificate }}"
            serverCertificateHostname: "{{ serverCertificateHostname }}"
        username: "{{ username }}"
    - name: privateConnectivity
      description: |
        Private connectivity.
      value:
        privateConnection: "{{ privateConnection }}"
    - name: salesforceMarketingCloudProfile
      description: |
        Profile for connecting to a Salesforce Marketing Cloud source.
      value:
        oauthClientCredentials:
          clientId: "{{ clientId }}"
          clientSecret:
            rawValue: "{{ rawValue }}"
            secretVersion: "{{ secretVersion }}"
        subdomain: "{{ subdomain }}"
    - name: salesforceProfile
      description: |
        Profile for connecting to a Salesforce source.
      value:
        domain: "{{ domain }}"
        oauth2ClientCredentials:
          clientId: "{{ clientId }}"
          clientSecret: "{{ clientSecret }}"
          secretManagerStoredClientSecret: "{{ secretManagerStoredClientSecret }}"
        userCredentials:
          password: "{{ password }}"
          secretManagerStoredPassword: "{{ secretManagerStoredPassword }}"
          secretManagerStoredSecurityToken: "{{ secretManagerStoredSecurityToken }}"
          securityToken: "{{ securityToken }}"
          username: "{{ username }}"
    - name: serviceNowProfile
      description: |
        Profile for connecting to a ServiceNow source.
      value:
        instance: "{{ instance }}"
        oauthClientCredentials:
          clientId: "{{ clientId }}"
          clientSecret:
            rawValue: "{{ rawValue }}"
            secretVersion: "{{ secretVersion }}"
        userPasswordCredentials:
          password:
            rawValue: "{{ rawValue }}"
            secretVersion: "{{ secretVersion }}"
          username: "{{ username }}"
    - name: spannerProfile
      description: |
        Profile for connecting to a Spanner source.
      value:
        database: "{{ database }}"
        host: "{{ host }}"
    - name: sqlServerProfile
      description: |
        Profile for connecting to a SQLServer source.
      value:
        database: "{{ database }}"
        hostname: "{{ hostname }}"
        password: "{{ password }}"
        port: {{ port }}
        secretManagerStoredPassword: "{{ secretManagerStoredPassword }}"
        sslConfig:
          basicEncryption: "{{ basicEncryption }}"
          encryptionAndServerValidation:
            caCertificate: "{{ caCertificate }}"
            serverCertificateHostname: "{{ serverCertificateHostname }}"
          encryptionNotEnforced: "{{ encryptionNotEnforced }}"
        username: "{{ username }}"
    - name: staticServiceIpConnectivity
      value: "{{ staticServiceIpConnectivity }}"
      description: |
        Static Service IP connectivity.
    - name: workdayProfile
      description: |
        Optional. Profile for connecting to a Workday source.
      value:
        host: "{{ host }}"
        oauthRefreshTokenCredentials:
          oauthClientCredentials:
            clientId: "{{ clientId }}"
            clientSecret:
              rawValue: "{{ rawValue }}"
              secretVersion: "{{ secretVersion }}"
          refreshToken:
            rawValue: "{{ rawValue }}"
            secretVersion: "{{ secretVersion }}"
        tenant: "{{ tenant }}"
    - name: connection_profile_id
      value: "{{ connection_profile_id }}"
    - name: force
      value: {{ force }}
    - name: request_id
      value: "{{ request_id }}"
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Use this method to update the parameters of a connection profile.

```sql
UPDATE google.datastream.connection_profiles
SET 
data__bigqueryProfile = '{{ bigqueryProfile }}',
data__dataverseProfile = '{{ dataverseProfile }}',
data__displayName = '{{ displayName }}',
data__forwardSshConnectivity = '{{ forwardSshConnectivity }}',
data__gcsProfile = '{{ gcsProfile }}',
data__labels = '{{ labels }}',
data__mongodbProfile = '{{ mongodbProfile }}',
data__mysqlProfile = '{{ mysqlProfile }}',
data__oracleProfile = '{{ oracleProfile }}',
data__postgresqlProfile = '{{ postgresqlProfile }}',
data__privateConnectivity = '{{ privateConnectivity }}',
data__salesforceMarketingCloudProfile = '{{ salesforceMarketingCloudProfile }}',
data__salesforceProfile = '{{ salesforceProfile }}',
data__serviceNowProfile = '{{ serviceNowProfile }}',
data__spannerProfile = '{{ spannerProfile }}',
data__sqlServerProfile = '{{ sqlServerProfile }}',
data__staticServiceIpConnectivity = '{{ staticServiceIpConnectivity }}',
data__workdayProfile = '{{ workdayProfile }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND connection_profiles_id = '{{ connection_profiles_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = {{ force}}
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
AND validate_only = {{ validate_only}}
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Use this method to delete a connection profile.

```sql
DELETE FROM google.datastream.connection_profiles
WHERE locations_id = '{{ locations_id }}' --required
AND connection_profiles_id = '{{ connection_profiles_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="discover"
    values={[
        { label: 'discover', value: 'discover' }
    ]}
>
<TabItem value="discover">

Use this method to discover a connection profile. The discover API call exposes the data objects and metadata belonging to the profile. Typically, a request returns children data objects of a parent data object that's optionally supplied in the request.

```sql
EXEC google.datastream.connection_profiles.discover 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"connectionProfile": "{{ connectionProfile }}", 
"connectionProfileName": "{{ connectionProfileName }}", 
"fullHierarchy": {{ fullHierarchy }}, 
"hierarchyDepth": {{ hierarchyDepth }}, 
"mongodbCluster": "{{ mongodbCluster }}", 
"mysqlRdbms": "{{ mysqlRdbms }}", 
"oracleRdbms": "{{ oracleRdbms }}", 
"postgresqlRdbms": "{{ postgresqlRdbms }}", 
"salesforceOrg": "{{ salesforceOrg }}", 
"sourceCatalog": "{{ sourceCatalog }}", 
"spannerDatabase": "{{ spannerDatabase }}", 
"sqlServerRdbms": "{{ sqlServerRdbms }}"
}'
;
```
</TabItem>
</Tabs>
