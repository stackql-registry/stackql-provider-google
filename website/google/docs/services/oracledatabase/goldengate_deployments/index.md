--- 
title: goldengate_deployments
hide_title: false
hide_table_of_contents: false
keywords:
  - goldengate_deployments
  - oracledatabase
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the goldengate_deployments resource in the google oracledatabase service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>goldengate_deployments</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="goldengate_deployments" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.oracledatabase.goldengate_deployments" /></td></tr>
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
    <td>Identifier. The name of the GoldengateDeployment resource in the following format: projects/&#123;project&#125;/locations/&#123;region&#125;/goldengateDeployments/&#123;goldengate_deployment&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The date and time that the GoldengateDeployment was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The display name for the GoldengateDeployment.</td>
</tr>
<tr>
    <td><CopyableCode code="entitlementId" /></td>
    <td><code>string</code></td>
    <td>Output only. The ID of the subscription entitlement associated with the GoldengateDeployment</td>
</tr>
<tr>
    <td><CopyableCode code="gcpOracleZone" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The GCP Oracle zone where Oracle GoldengateDeployment is hosted. Example: us-east4-b-r2. If not specified, the system will pick a zone based on availability.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels or tags associated with the GoldengateDeployment.</td>
</tr>
<tr>
    <td><CopyableCode code="ociUrl" /></td>
    <td><code>string</code></td>
    <td>Output only. HTTPS link to OCI resources exposed to Customer via UI Interface.</td>
</tr>
<tr>
    <td><CopyableCode code="odbNetwork" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The name of the OdbNetwork associated with the GoldengateDeployment.</td>
</tr>
<tr>
    <td><CopyableCode code="odbSubnet" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The name of the OdbSubnet associated with the GoldengateDeployment for IP allocation.</td>
</tr>
<tr>
    <td><CopyableCode code="properties" /></td>
    <td><code>object</code></td>
    <td>Required. Immutable. The properties of the GoldengateDeployment. (id: GoldengateDeploymentProperties)</td>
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
    <td>Identifier. The name of the GoldengateDeployment resource in the following format: projects/&#123;project&#125;/locations/&#123;region&#125;/goldengateDeployments/&#123;goldengate_deployment&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The date and time that the GoldengateDeployment was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The display name for the GoldengateDeployment.</td>
</tr>
<tr>
    <td><CopyableCode code="entitlementId" /></td>
    <td><code>string</code></td>
    <td>Output only. The ID of the subscription entitlement associated with the GoldengateDeployment</td>
</tr>
<tr>
    <td><CopyableCode code="gcpOracleZone" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The GCP Oracle zone where Oracle GoldengateDeployment is hosted. Example: us-east4-b-r2. If not specified, the system will pick a zone based on availability.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels or tags associated with the GoldengateDeployment.</td>
</tr>
<tr>
    <td><CopyableCode code="ociUrl" /></td>
    <td><code>string</code></td>
    <td>Output only. HTTPS link to OCI resources exposed to Customer via UI Interface.</td>
</tr>
<tr>
    <td><CopyableCode code="odbNetwork" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The name of the OdbNetwork associated with the GoldengateDeployment.</td>
</tr>
<tr>
    <td><CopyableCode code="odbSubnet" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The name of the OdbSubnet associated with the GoldengateDeployment for IP allocation.</td>
</tr>
<tr>
    <td><CopyableCode code="properties" /></td>
    <td><code>object</code></td>
    <td>Required. Immutable. The properties of the GoldengateDeployment. (id: GoldengateDeploymentProperties)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-goldengate_deployments_id"><code>goldengate_deployments_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single GoldengateDeployment.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all the GoldengateDeployments for the given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-goldengate_deployment_id"><code>goldengate_deployment_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new GoldengateDeployment in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-goldengate_deployments_id"><code>goldengate_deployments_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the `labels` of a single GoldengateDeployment.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-goldengate_deployments_id"><code>goldengate_deployments_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single GoldengateDeployment.</td>
</tr>
<tr>
    <td><a href="#start"><CopyableCode code="start" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-goldengateDeploymentsId"><code>goldengateDeploymentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Starts a single GoldengateDeployment.</td>
</tr>
<tr>
    <td><a href="#stop"><CopyableCode code="stop" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-goldengateDeploymentsId"><code>goldengateDeploymentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Stops a single GoldengateDeployment.</td>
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
<tr id="parameter-goldengateDeploymentsId">
    <td><CopyableCode code="goldengateDeploymentsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-goldengate_deployments_id">
    <td><CopyableCode code="goldengate_deployments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: goldengateDeploymentsId)</td>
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
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-goldengate_deployment_id">
    <td><CopyableCode code="goldengate_deployment_id" /></td>
    <td><code>string</code></td>
    <td> (wire: goldengateDeploymentId)</td>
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

Gets details of a single GoldengateDeployment.

```sql
SELECT
name,
createTime,
displayName,
entitlementId,
gcpOracleZone,
labels,
ociUrl,
odbNetwork,
odbSubnet,
properties
FROM google.oracledatabase.goldengate_deployments
WHERE locations_id = '{{ locations_id }}' -- required
AND goldengate_deployments_id = '{{ goldengate_deployments_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all the GoldengateDeployments for the given project and location.

```sql
SELECT
name,
createTime,
displayName,
entitlementId,
gcpOracleZone,
labels,
ociUrl,
odbNetwork,
odbSubnet,
properties
FROM google.oracledatabase.goldengate_deployments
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

Creates a new GoldengateDeployment in a given project and location.

```sql
INSERT INTO google.oracledatabase.goldengate_deployments (
data__displayName,
data__gcpOracleZone,
data__labels,
data__name,
data__odbNetwork,
data__odbSubnet,
data__properties,
locations_id,
projectsId,
goldengate_deployment_id,
request_id
)
SELECT 
'{{ displayName }}',
'{{ gcpOracleZone }}',
'{{ labels }}',
'{{ name }}',
'{{ odbNetwork }}',
'{{ odbSubnet }}',
'{{ properties }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ goldengate_deployment_id }}',
'{{ request_id }}'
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
- name: goldengate_deployments
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the goldengate_deployments resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the goldengate_deployments resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. Immutable. The display name for the GoldengateDeployment.
    - name: gcpOracleZone
      value: "{{ gcpOracleZone }}"
      description: |
        Optional. Immutable. The GCP Oracle zone where Oracle GoldengateDeployment is hosted. Example: us-east4-b-r2. If not specified, the system will pick a zone based on availability.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. The labels or tags associated with the GoldengateDeployment.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The name of the GoldengateDeployment resource in the following format: projects/{project}/locations/{region}/goldengateDeployments/{goldengate_deployment}
    - name: odbNetwork
      value: "{{ odbNetwork }}"
      description: |
        Optional. Immutable. The name of the OdbNetwork associated with the GoldengateDeployment.
    - name: odbSubnet
      value: "{{ odbSubnet }}"
      description: |
        Required. Immutable. The name of the OdbSubnet associated with the GoldengateDeployment for IP allocation.
    - name: properties
      description: |
        Required. Immutable. The properties of the GoldengateDeployment.
      value:
        backupSchedule:
          backupScheduledTime: "{{ backupScheduledTime }}"
          bucket: "{{ bucket }}"
          compartmentId: "{{ compartmentId }}"
          frequencyBackupScheduled: "{{ frequencyBackupScheduled }}"
          metadataOnly: {{ metadataOnly }}
          namespace: "{{ namespace }}"
        category: "{{ category }}"
        cpuCoreCount: {{ cpuCoreCount }}
        deploymentBackupId: "{{ deploymentBackupId }}"
        deploymentDiagnosticData:
          bucket: "{{ bucket }}"
          diagnosticEndTime: "{{ diagnosticEndTime }}"
          diagnosticStartTime: "{{ diagnosticStartTime }}"
          diagnosticState: "{{ diagnosticState }}"
          namespace: "{{ namespace }}"
          object: "{{ object }}"
        deploymentRole: "{{ deploymentRole }}"
        deploymentType: "{{ deploymentType }}"
        deploymentUrl: "{{ deploymentUrl }}"
        description: "{{ description }}"
        environmentType: "{{ environmentType }}"
        fqdn: "{{ fqdn }}"
        healthy: {{ healthy }}
        ingressIps:
          - ingressIpAddress: "{{ ingressIpAddress }}"
        isAutoScalingEnabled: {{ isAutoScalingEnabled }}
        isLatestVersion: {{ isLatestVersion }}
        isPublic: {{ isPublic }}
        isStorageUtilizationLimitExceeded: {{ isStorageUtilizationLimitExceeded }}
        lastBackupScheduleTime: "{{ lastBackupScheduleTime }}"
        licenseModel: "{{ licenseModel }}"
        lifecycleDetails: "{{ lifecycleDetails }}"
        lifecycleState: "{{ lifecycleState }}"
        lifecycleSubState: "{{ lifecycleSubState }}"
        loadBalancerId: "{{ loadBalancerId }}"
        loadBalancerSubnetId: "{{ loadBalancerSubnetId }}"
        locks:
          - compartmentId: "{{ compartmentId }}"
            createTime: "{{ createTime }}"
            message: "{{ message }}"
            relatedResourceId: "{{ relatedResourceId }}"
            type: "{{ type }}"
        maintenanceConfig:
          bundleReleaseUpgradePeriodDays: {{ bundleReleaseUpgradePeriodDays }}
          interimReleaseUpgradePeriodDays: {{ interimReleaseUpgradePeriodDays }}
          isInterimReleaseAutoUpgradeEnabled: {{ isInterimReleaseAutoUpgradeEnabled }}
          majorReleaseUpgradePeriodDays: {{ majorReleaseUpgradePeriodDays }}
          securityPatchUpgradePeriodDays: {{ securityPatchUpgradePeriodDays }}
        maintenanceWindow:
          day: "{{ day }}"
          startHour: {{ startHour }}
        nextBackupScheduleTime: "{{ nextBackupScheduleTime }}"
        nextMaintenanceActionType: "{{ nextMaintenanceActionType }}"
        nextMaintenanceDescription: "{{ nextMaintenanceDescription }}"
        nextMaintenanceTime: "{{ nextMaintenanceTime }}"
        nsgIds:
          - "{{ nsgIds }}"
        ocid: "{{ ocid }}"
        oggData:
          adminPassword: "{{ adminPassword }}"
          adminPasswordSecretVersion: "{{ adminPasswordSecretVersion }}"
          adminUsername: "{{ adminUsername }}"
          certificate: "{{ certificate }}"
          credentialStore: "{{ credentialStore }}"
          deployment: "{{ deployment }}"
          groupRolesMapping:
            administratorGroupId: "{{ administratorGroupId }}"
            operatorGroupId: "{{ operatorGroupId }}"
            securityGroupId: "{{ securityGroupId }}"
            userGroupId: "{{ userGroupId }}"
          identityDomainId: "{{ identityDomainId }}"
          oggVersion: "{{ oggVersion }}"
          passwordSecretId: "{{ passwordSecretId }}"
        oggVersionSupportEndTime: "{{ oggVersionSupportEndTime }}"
        placements:
          - availabilityDomain: "{{ availabilityDomain }}"
            faultDomain: "{{ faultDomain }}"
        privateIpAddress: "{{ privateIpAddress }}"
        publicIpAddress: "{{ publicIpAddress }}"
        roleChangeTime: "{{ roleChangeTime }}"
        storageUtilizationBytes: "{{ storageUtilizationBytes }}"
        updateTime: "{{ updateTime }}"
        upgradeRequiredTime: "{{ upgradeRequiredTime }}"
    - name: goldengate_deployment_id
      value: "{{ goldengate_deployment_id }}"
    - name: request_id
      value: "{{ request_id }}"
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

Updates the `labels` of a single GoldengateDeployment.

```sql
UPDATE google.oracledatabase.goldengate_deployments
SET 
data__displayName = '{{ displayName }}',
data__gcpOracleZone = '{{ gcpOracleZone }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__odbNetwork = '{{ odbNetwork }}',
data__odbSubnet = '{{ odbSubnet }}',
data__properties = '{{ properties }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND goldengate_deployments_id = '{{ goldengate_deployments_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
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

Deletes a single GoldengateDeployment.

```sql
DELETE FROM google.oracledatabase.goldengate_deployments
WHERE locations_id = '{{ locations_id }}' --required
AND goldengate_deployments_id = '{{ goldengate_deployments_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="start"
    values={[
        { label: 'start', value: 'start' },
        { label: 'stop', value: 'stop' }
    ]}
>
<TabItem value="start">

Starts a single GoldengateDeployment.

```sql
EXEC google.oracledatabase.goldengate_deployments.start 
@locationsId='{{ locationsId }}' --required, 
@goldengateDeploymentsId='{{ goldengateDeploymentsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="stop">

Stops a single GoldengateDeployment.

```sql
EXEC google.oracledatabase.goldengate_deployments.stop 
@locationsId='{{ locationsId }}' --required, 
@goldengateDeploymentsId='{{ goldengateDeploymentsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
