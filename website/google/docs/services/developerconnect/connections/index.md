--- 
title: connections
hide_title: false
hide_table_of_contents: false
keywords:
  - connections
  - developerconnect
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: Query, deploy and manage google resources using SQL
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>connections</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="connections" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.developerconnect.connections" /></td></tr>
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
    <td>Identifier. The resource name of the connection, in the format `projects/&#123;project&#125;/locations/&#123;location&#125;/connections/&#123;connection_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Allows clients to store small amounts of arbitrary data.</td>
</tr>
<tr>
    <td><CopyableCode code="bitbucketCloudConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for connections to an instance of Bitbucket Clouds. (id: BitbucketCloudConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="bitbucketDataCenterConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for connections to an instance of Bitbucket Data Center. (id: BitbucketDataCenterConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Create timestamp</td>
</tr>
<tr>
    <td><CopyableCode code="cryptoKeyConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The crypto key configuration. This field is used by the Customer-Managed Encryption Keys (CMEK) feature. (id: CryptoKeyConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Delete timestamp</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If disabled is set to true, functionality is disabled for this connection. Repository based API methods and webhooks processing for repositories in this connection will be disabled.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="gitProxyConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for the git proxy feature. Enabling the git proxy allows clients to perform git operations on the repositories linked in the connection. [Learn more](https://docs.cloud.google.com/developer-connect/docs/configure-git-proxy). (id: GitProxyConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="githubConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for connections to github.com. (id: GitHubConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="githubEnterpriseConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for connections to an instance of GitHub Enterprise. (id: GitHubEnterpriseConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="gitlabConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for connections to gitlab.com. (id: GitLabConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="gitlabEnterpriseConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for connections to an instance of GitLab Enterprise. (id: GitLabEnterpriseConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="httpConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for connections to an HTTP service provider. (id: GenericHTTPEndpointConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="installationState" /></td>
    <td><code>object</code></td>
    <td>Output only. Installation state of the Connection. (id: InstallationState)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Set to true when the connection is being set up or updated in the background.</td>
</tr>
<tr>
    <td><CopyableCode code="secureSourceManagerInstanceConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for connections to an instance of Secure Source Manager. (id: SecureSourceManagerInstanceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. A system-assigned unique identifier for the Connection.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Update timestamp</td>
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
    <td>Identifier. The resource name of the connection, in the format `projects/&#123;project&#125;/locations/&#123;location&#125;/connections/&#123;connection_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Allows clients to store small amounts of arbitrary data.</td>
</tr>
<tr>
    <td><CopyableCode code="bitbucketCloudConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for connections to an instance of Bitbucket Clouds. (id: BitbucketCloudConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="bitbucketDataCenterConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for connections to an instance of Bitbucket Data Center. (id: BitbucketDataCenterConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Create timestamp</td>
</tr>
<tr>
    <td><CopyableCode code="cryptoKeyConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The crypto key configuration. This field is used by the Customer-Managed Encryption Keys (CMEK) feature. (id: CryptoKeyConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Delete timestamp</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If disabled is set to true, functionality is disabled for this connection. Repository based API methods and webhooks processing for repositories in this connection will be disabled.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="gitProxyConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for the git proxy feature. Enabling the git proxy allows clients to perform git operations on the repositories linked in the connection. [Learn more](https://docs.cloud.google.com/developer-connect/docs/configure-git-proxy). (id: GitProxyConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="githubConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for connections to github.com. (id: GitHubConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="githubEnterpriseConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for connections to an instance of GitHub Enterprise. (id: GitHubEnterpriseConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="gitlabConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for connections to gitlab.com. (id: GitLabConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="gitlabEnterpriseConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for connections to an instance of GitLab Enterprise. (id: GitLabEnterpriseConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="httpConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for connections to an HTTP service provider. (id: GenericHTTPEndpointConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="installationState" /></td>
    <td><code>object</code></td>
    <td>Output only. Installation state of the Connection. (id: InstallationState)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Set to true when the connection is being set up or updated in the background.</td>
</tr>
<tr>
    <td><CopyableCode code="secureSourceManagerInstanceConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for connections to an instance of Secure Source Manager. (id: SecureSourceManagerInstanceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. A system-assigned unique identifier for the Connection.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Update timestamp</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single Connection.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Connections in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-connection_id"><code>connection_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a new Connection in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates the parameters of a single Connection.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deletes a single Connection.</td>
</tr>
<tr>
    <td><a href="#processgithub_enterprise_webhook"><CopyableCode code="processgithub_enterprise_webhook" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>ProcessGitHubEnterpriseWebhook is called by the external GitHub Enterprise instances for notifying events.</td>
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
<tr id="parameter-connections_id">
    <td><CopyableCode code="connections_id" /></td>
    <td><code>string</code></td>
    <td> (wire: connectionsId)</td>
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
<tr id="parameter-allow_missing">
    <td><CopyableCode code="allow_missing" /></td>
    <td><code>boolean</code></td>
    <td> (wire: allowMissing)</td>
</tr>
<tr id="parameter-connection_id">
    <td><CopyableCode code="connection_id" /></td>
    <td><code>string</code></td>
    <td> (wire: connectionId)</td>
</tr>
<tr id="parameter-etag">
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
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

Gets details of a single Connection.

```sql
SELECT
name,
annotations,
bitbucketCloudConfig,
bitbucketDataCenterConfig,
createTime,
cryptoKeyConfig,
deleteTime,
disabled,
etag,
gitProxyConfig,
githubConfig,
githubEnterpriseConfig,
gitlabConfig,
gitlabEnterpriseConfig,
httpConfig,
installationState,
labels,
reconciling,
secureSourceManagerInstanceConfig,
uid,
updateTime
FROM google.developerconnect.connections
WHERE locations_id = '{{ locations_id }}' -- required
AND connections_id = '{{ connections_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Connections in a given project and location.

```sql
SELECT
name,
annotations,
bitbucketCloudConfig,
bitbucketDataCenterConfig,
createTime,
cryptoKeyConfig,
deleteTime,
disabled,
etag,
gitProxyConfig,
githubConfig,
githubEnterpriseConfig,
gitlabConfig,
gitlabEnterpriseConfig,
httpConfig,
installationState,
labels,
reconciling,
secureSourceManagerInstanceConfig,
uid,
updateTime
FROM google.developerconnect.connections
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

Creates a new Connection in a given project and location.

```sql
INSERT INTO google.developerconnect.connections (
data__annotations,
data__bitbucketCloudConfig,
data__bitbucketDataCenterConfig,
data__cryptoKeyConfig,
data__disabled,
data__etag,
data__gitProxyConfig,
data__githubConfig,
data__githubEnterpriseConfig,
data__gitlabConfig,
data__gitlabEnterpriseConfig,
data__httpConfig,
data__labels,
data__name,
data__secureSourceManagerInstanceConfig,
locations_id,
projectsId,
connection_id,
request_id,
validate_only
)
SELECT 
'{{ annotations }}',
'{{ bitbucketCloudConfig }}',
'{{ bitbucketDataCenterConfig }}',
'{{ cryptoKeyConfig }}',
{{ disabled }},
'{{ etag }}',
'{{ gitProxyConfig }}',
'{{ githubConfig }}',
'{{ githubEnterpriseConfig }}',
'{{ gitlabConfig }}',
'{{ gitlabEnterpriseConfig }}',
'{{ httpConfig }}',
'{{ labels }}',
'{{ name }}',
'{{ secureSourceManagerInstanceConfig }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ connection_id }}',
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
- name: connections
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the connections resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the connections resource.
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Optional. Allows clients to store small amounts of arbitrary data.
    - name: bitbucketCloudConfig
      description: |
        Configuration for connections to an instance of Bitbucket Clouds.
      value:
        authorizerCredential:
          userTokenSecretVersion: "{{ userTokenSecretVersion }}"
          username: "{{ username }}"
        readAuthorizerCredential:
          userTokenSecretVersion: "{{ userTokenSecretVersion }}"
          username: "{{ username }}"
        webhookSecretSecretVersion: "{{ webhookSecretSecretVersion }}"
        workspace: "{{ workspace }}"
    - name: bitbucketDataCenterConfig
      description: |
        Configuration for connections to an instance of Bitbucket Data Center.
      value:
        authorizerCredential:
          userTokenSecretVersion: "{{ userTokenSecretVersion }}"
          username: "{{ username }}"
        hostUri: "{{ hostUri }}"
        readAuthorizerCredential:
          userTokenSecretVersion: "{{ userTokenSecretVersion }}"
          username: "{{ username }}"
        serverVersion: "{{ serverVersion }}"
        serviceDirectoryConfig:
          service: "{{ service }}"
        sslCaCertificate: "{{ sslCaCertificate }}"
        webhookSecretSecretVersion: "{{ webhookSecretSecretVersion }}"
    - name: cryptoKeyConfig
      description: |
        Optional. The crypto key configuration. This field is used by the Customer-Managed Encryption Keys (CMEK) feature.
      value:
        keyReference: "{{ keyReference }}"
    - name: disabled
      value: {{ disabled }}
      description: |
        Optional. If disabled is set to true, functionality is disabled for this connection. Repository based API methods and webhooks processing for repositories in this connection will be disabled.
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.
    - name: gitProxyConfig
      description: |
        Optional. Configuration for the git proxy feature. Enabling the git proxy allows clients to perform git operations on the repositories linked in the connection. [Learn more](https://docs.cloud.google.com/developer-connect/docs/configure-git-proxy).
      value:
        enabled: {{ enabled }}
        httpProxyBaseUri: "{{ httpProxyBaseUri }}"
    - name: githubConfig
      description: |
        Configuration for connections to github.com.
      value:
        appInstallationId: "{{ appInstallationId }}"
        authorizerCredential:
          oauthTokenSecretVersion: "{{ oauthTokenSecretVersion }}"
          username: "{{ username }}"
        githubApp: "{{ githubApp }}"
        installationUri: "{{ installationUri }}"
    - name: githubEnterpriseConfig
      description: |
        Configuration for connections to an instance of GitHub Enterprise.
      value:
        appId: "{{ appId }}"
        appInstallationId: "{{ appInstallationId }}"
        appSlug: "{{ appSlug }}"
        hostUri: "{{ hostUri }}"
        installationUri: "{{ installationUri }}"
        organization: "{{ organization }}"
        privateKeySecretVersion: "{{ privateKeySecretVersion }}"
        serverVersion: "{{ serverVersion }}"
        serviceDirectoryConfig:
          service: "{{ service }}"
        sslCaCertificate: "{{ sslCaCertificate }}"
        webhookSecretSecretVersion: "{{ webhookSecretSecretVersion }}"
    - name: gitlabConfig
      description: |
        Configuration for connections to gitlab.com.
      value:
        authorizerCredential:
          userTokenSecretVersion: "{{ userTokenSecretVersion }}"
          username: "{{ username }}"
        readAuthorizerCredential:
          userTokenSecretVersion: "{{ userTokenSecretVersion }}"
          username: "{{ username }}"
        webhookSecretSecretVersion: "{{ webhookSecretSecretVersion }}"
    - name: gitlabEnterpriseConfig
      description: |
        Configuration for connections to an instance of GitLab Enterprise.
      value:
        authorizerCredential:
          userTokenSecretVersion: "{{ userTokenSecretVersion }}"
          username: "{{ username }}"
        hostUri: "{{ hostUri }}"
        readAuthorizerCredential:
          userTokenSecretVersion: "{{ userTokenSecretVersion }}"
          username: "{{ username }}"
        serverVersion: "{{ serverVersion }}"
        serviceDirectoryConfig:
          service: "{{ service }}"
        sslCaCertificate: "{{ sslCaCertificate }}"
        webhookSecretSecretVersion: "{{ webhookSecretSecretVersion }}"
    - name: httpConfig
      description: |
        Optional. Configuration for connections to an HTTP service provider.
      value:
        basicAuthentication:
          passwordSecretVersion: "{{ passwordSecretVersion }}"
          username: "{{ username }}"
        bearerTokenAuthentication:
          tokenSecretVersion: "{{ tokenSecretVersion }}"
        hostUri: "{{ hostUri }}"
        serviceDirectoryConfig:
          service: "{{ service }}"
        sslCaCertificate: "{{ sslCaCertificate }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels as key value pairs
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the connection, in the format \`projects/{project}/locations/{location}/connections/{connection_id}\`.
    - name: secureSourceManagerInstanceConfig
      description: |
        Configuration for connections to an instance of Secure Source Manager.
      value:
        instance: "{{ instance }}"
    - name: connection_id
      value: "{{ connection_id }}"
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

Updates the parameters of a single Connection.

```sql
UPDATE google.developerconnect.connections
SET 
data__annotations = '{{ annotations }}',
data__bitbucketCloudConfig = '{{ bitbucketCloudConfig }}',
data__bitbucketDataCenterConfig = '{{ bitbucketDataCenterConfig }}',
data__cryptoKeyConfig = '{{ cryptoKeyConfig }}',
data__disabled = {{ disabled }},
data__etag = '{{ etag }}',
data__gitProxyConfig = '{{ gitProxyConfig }}',
data__githubConfig = '{{ githubConfig }}',
data__githubEnterpriseConfig = '{{ githubEnterpriseConfig }}',
data__gitlabConfig = '{{ gitlabConfig }}',
data__gitlabEnterpriseConfig = '{{ gitlabEnterpriseConfig }}',
data__httpConfig = '{{ httpConfig }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__secureSourceManagerInstanceConfig = '{{ secureSourceManagerInstanceConfig }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND connections_id = '{{ connections_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = {{ allow_missing}}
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

Deletes a single Connection.

```sql
DELETE FROM google.developerconnect.connections
WHERE locations_id = '{{ locations_id }}' --required
AND connections_id = '{{ connections_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
AND request_id = '{{ request_id }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="processgithub_enterprise_webhook"
    values={[
        { label: 'processgithub_enterprise_webhook', value: 'processgithub_enterprise_webhook' }
    ]}
>
<TabItem value="processgithub_enterprise_webhook">

ProcessGitHubEnterpriseWebhook is called by the external GitHub Enterprise instances for notifying events.

```sql
EXEC google.developerconnect.connections.processgithub_enterprise_webhook 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"body": "{{ body }}"
}'
;
```
</TabItem>
</Tabs>
