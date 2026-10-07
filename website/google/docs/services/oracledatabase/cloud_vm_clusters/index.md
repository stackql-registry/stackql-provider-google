--- 
title: cloud_vm_clusters
hide_title: false
hide_table_of_contents: false
keywords:
  - cloud_vm_clusters
  - oracledatabase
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

Creates, updates, deletes, gets or lists a <code>cloud_vm_clusters</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="cloud_vm_clusters" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.oracledatabase.cloud_vm_clusters" /></td></tr>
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
    <td>Identifier. The name of the VM Cluster resource with the format: projects/&#123;project&#125;/locations/&#123;region&#125;/cloudVmClusters/&#123;cloud_vm_cluster&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="backupOdbSubnet" /></td>
    <td><code>string</code></td>
    <td>Optional. The name of the backup OdbSubnet associated with the VM Cluster. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/odbNetworks/&#123;odb_network&#125;/odbSubnets/&#123;odb_subnet&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="backupSubnetCidr" /></td>
    <td><code>string</code></td>
    <td>Optional. CIDR range of the backup subnet.</td>
</tr>
<tr>
    <td><CopyableCode code="cidr" /></td>
    <td><code>string</code></td>
    <td>Optional. Network settings. CIDR to use for cluster IP allocation.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The date and time that the VM cluster was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly name for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="exadataInfrastructure" /></td>
    <td><code>string</code></td>
    <td>Required. The name of the Exadata Infrastructure resource on which VM cluster resource is created, in the following format: projects/&#123;project&#125;/locations/&#123;region&#125;/cloudExadataInfrastuctures/&#123;cloud_extradata_infrastructure&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="exascaleDbStorageVault" /></td>
    <td><code>string</code></td>
    <td>Optional. The name of ExascaleDbStorageVault associated with the VM Cluster. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/exascaleDbStorageVaults/&#123;exascale_db_storage_vault&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="gcpOracleZone" /></td>
    <td><code>string</code></td>
    <td>Output only. The GCP Oracle zone where Oracle CloudVmCluster is hosted. This will be the same as the gcp_oracle_zone of the CloudExadataInfrastructure. Example: us-east4-b-r2.</td>
</tr>
<tr>
    <td><CopyableCode code="identityConnector" /></td>
    <td><code>object</code></td>
    <td>Output only. The identity connector details which will allow OCI to securely access the resources in the customer project. (id: IdentityConnector)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels or tags associated with the VM Cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Optional. The name of the VPC network. Format: projects/&#123;project&#125;/global/networks/&#123;network&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="odbNetwork" /></td>
    <td><code>string</code></td>
    <td>Optional. The name of the OdbNetwork associated with the VM Cluster. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/odbNetworks/&#123;odb_network&#125; It is optional but if specified, this should match the parent ODBNetwork of the odb_subnet and backup_odb_subnet.</td>
</tr>
<tr>
    <td><CopyableCode code="odbSubnet" /></td>
    <td><code>string</code></td>
    <td>Optional. The name of the OdbSubnet associated with the VM Cluster for IP allocation. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/odbNetworks/&#123;odb_network&#125;/odbSubnets/&#123;odb_subnet&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="properties" /></td>
    <td><code>object</code></td>
    <td>Optional. Various properties of the VM Cluster. (id: CloudVmClusterProperties)</td>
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
    <td>Identifier. The name of the VM Cluster resource with the format: projects/&#123;project&#125;/locations/&#123;region&#125;/cloudVmClusters/&#123;cloud_vm_cluster&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="backupOdbSubnet" /></td>
    <td><code>string</code></td>
    <td>Optional. The name of the backup OdbSubnet associated with the VM Cluster. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/odbNetworks/&#123;odb_network&#125;/odbSubnets/&#123;odb_subnet&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="backupSubnetCidr" /></td>
    <td><code>string</code></td>
    <td>Optional. CIDR range of the backup subnet.</td>
</tr>
<tr>
    <td><CopyableCode code="cidr" /></td>
    <td><code>string</code></td>
    <td>Optional. Network settings. CIDR to use for cluster IP allocation.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The date and time that the VM cluster was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly name for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="exadataInfrastructure" /></td>
    <td><code>string</code></td>
    <td>Required. The name of the Exadata Infrastructure resource on which VM cluster resource is created, in the following format: projects/&#123;project&#125;/locations/&#123;region&#125;/cloudExadataInfrastuctures/&#123;cloud_extradata_infrastructure&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="exascaleDbStorageVault" /></td>
    <td><code>string</code></td>
    <td>Optional. The name of ExascaleDbStorageVault associated with the VM Cluster. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/exascaleDbStorageVaults/&#123;exascale_db_storage_vault&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="gcpOracleZone" /></td>
    <td><code>string</code></td>
    <td>Output only. The GCP Oracle zone where Oracle CloudVmCluster is hosted. This will be the same as the gcp_oracle_zone of the CloudExadataInfrastructure. Example: us-east4-b-r2.</td>
</tr>
<tr>
    <td><CopyableCode code="identityConnector" /></td>
    <td><code>object</code></td>
    <td>Output only. The identity connector details which will allow OCI to securely access the resources in the customer project. (id: IdentityConnector)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels or tags associated with the VM Cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Optional. The name of the VPC network. Format: projects/&#123;project&#125;/global/networks/&#123;network&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="odbNetwork" /></td>
    <td><code>string</code></td>
    <td>Optional. The name of the OdbNetwork associated with the VM Cluster. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/odbNetworks/&#123;odb_network&#125; It is optional but if specified, this should match the parent ODBNetwork of the odb_subnet and backup_odb_subnet.</td>
</tr>
<tr>
    <td><CopyableCode code="odbSubnet" /></td>
    <td><code>string</code></td>
    <td>Optional. The name of the OdbSubnet associated with the VM Cluster for IP allocation. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/odbNetworks/&#123;odb_network&#125;/odbSubnets/&#123;odb_subnet&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="properties" /></td>
    <td><code>object</code></td>
    <td>Optional. Various properties of the VM Cluster. (id: CloudVmClusterProperties)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-cloud_vm_clusters_id"><code>cloud_vm_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single VM Cluster.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the VM Clusters in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-cloud_vm_cluster_id"><code>cloud_vm_cluster_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new VM Cluster in a given project and location.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-cloud_vm_clusters_id"><code>cloud_vm_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single VM Cluster.</td>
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
<tr id="parameter-cloud_vm_clusters_id">
    <td><CopyableCode code="cloud_vm_clusters_id" /></td>
    <td><code>string</code></td>
    <td> (wire: cloudVmClustersId)</td>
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
<tr id="parameter-cloud_vm_cluster_id">
    <td><CopyableCode code="cloud_vm_cluster_id" /></td>
    <td><code>string</code></td>
    <td> (wire: cloudVmClusterId)</td>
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

Gets details of a single VM Cluster.

```sql
SELECT
name,
backupOdbSubnet,
backupSubnetCidr,
cidr,
createTime,
displayName,
exadataInfrastructure,
exascaleDbStorageVault,
gcpOracleZone,
identityConnector,
labels,
network,
odbNetwork,
odbSubnet,
properties
FROM google.oracledatabase.cloud_vm_clusters
WHERE locations_id = '{{ locations_id }}' -- required
AND cloud_vm_clusters_id = '{{ cloud_vm_clusters_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists the VM Clusters in a given project and location.

```sql
SELECT
name,
backupOdbSubnet,
backupSubnetCidr,
cidr,
createTime,
displayName,
exadataInfrastructure,
exascaleDbStorageVault,
gcpOracleZone,
identityConnector,
labels,
network,
odbNetwork,
odbSubnet,
properties
FROM google.oracledatabase.cloud_vm_clusters
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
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

Creates a new VM Cluster in a given project and location.

```sql
INSERT INTO google.oracledatabase.cloud_vm_clusters (
data__backupOdbSubnet,
data__backupSubnetCidr,
data__cidr,
data__displayName,
data__exadataInfrastructure,
data__exascaleDbStorageVault,
data__labels,
data__name,
data__network,
data__odbNetwork,
data__odbSubnet,
data__properties,
locations_id,
projectsId,
cloud_vm_cluster_id,
request_id
)
SELECT 
'{{ backupOdbSubnet }}',
'{{ backupSubnetCidr }}',
'{{ cidr }}',
'{{ displayName }}',
'{{ exadataInfrastructure }}',
'{{ exascaleDbStorageVault }}',
'{{ labels }}',
'{{ name }}',
'{{ network }}',
'{{ odbNetwork }}',
'{{ odbSubnet }}',
'{{ properties }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ cloud_vm_cluster_id }}',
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
- name: cloud_vm_clusters
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the cloud_vm_clusters resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the cloud_vm_clusters resource.
    - name: backupOdbSubnet
      value: "{{ backupOdbSubnet }}"
      description: |
        Optional. The name of the backup OdbSubnet associated with the VM Cluster. Format: projects/{project}/locations/{location}/odbNetworks/{odb_network}/odbSubnets/{odb_subnet}
    - name: backupSubnetCidr
      value: "{{ backupSubnetCidr }}"
      description: |
        Optional. CIDR range of the backup subnet.
    - name: cidr
      value: "{{ cidr }}"
      description: |
        Optional. Network settings. CIDR to use for cluster IP allocation.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. User friendly name for this resource.
    - name: exadataInfrastructure
      value: "{{ exadataInfrastructure }}"
      description: |
        Required. The name of the Exadata Infrastructure resource on which VM cluster resource is created, in the following format: projects/{project}/locations/{region}/cloudExadataInfrastuctures/{cloud_extradata_infrastructure}
    - name: exascaleDbStorageVault
      value: "{{ exascaleDbStorageVault }}"
      description: |
        Optional. The name of ExascaleDbStorageVault associated with the VM Cluster. Format: projects/{project}/locations/{location}/exascaleDbStorageVaults/{exascale_db_storage_vault}
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels or tags associated with the VM Cluster.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The name of the VM Cluster resource with the format: projects/{project}/locations/{region}/cloudVmClusters/{cloud_vm_cluster}
    - name: network
      value: "{{ network }}"
      description: |
        Optional. The name of the VPC network. Format: projects/{project}/global/networks/{network}
    - name: odbNetwork
      value: "{{ odbNetwork }}"
      description: |
        Optional. The name of the OdbNetwork associated with the VM Cluster. Format: projects/{project}/locations/{location}/odbNetworks/{odb_network} It is optional but if specified, this should match the parent ODBNetwork of the odb_subnet and backup_odb_subnet.
    - name: odbSubnet
      value: "{{ odbSubnet }}"
      description: |
        Optional. The name of the OdbSubnet associated with the VM Cluster for IP allocation. Format: projects/{project}/locations/{location}/odbNetworks/{odb_network}/odbSubnets/{odb_subnet}
    - name: properties
      description: |
        Optional. Various properties of the VM Cluster.
      value:
        clusterName: "{{ clusterName }}"
        compartmentId: "{{ compartmentId }}"
        computeModel: "{{ computeModel }}"
        cpuCoreCount: {{ cpuCoreCount }}
        dataStorageSizeTb: {{ dataStorageSizeTb }}
        dbNodeStorageSizeGb: {{ dbNodeStorageSizeGb }}
        dbServerOcids:
          - "{{ dbServerOcids }}"
        diagnosticsDataCollectionOptions:
          diagnosticsEventsEnabled: {{ diagnosticsEventsEnabled }}
          healthMonitoringEnabled: {{ healthMonitoringEnabled }}
          incidentLogsEnabled: {{ incidentLogsEnabled }}
        diskRedundancy: "{{ diskRedundancy }}"
        dnsListenerIp: "{{ dnsListenerIp }}"
        domain: "{{ domain }}"
        giVersion: "{{ giVersion }}"
        hostname: "{{ hostname }}"
        hostnamePrefix: "{{ hostnamePrefix }}"
        licenseType: "{{ licenseType }}"
        localBackupEnabled: {{ localBackupEnabled }}
        memorySizeGb: {{ memorySizeGb }}
        nodeCount: {{ nodeCount }}
        ociUrl: "{{ ociUrl }}"
        ocid: "{{ ocid }}"
        ocpuCount: {{ ocpuCount }}
        scanDns: "{{ scanDns }}"
        scanDnsRecordId: "{{ scanDnsRecordId }}"
        scanIpIds:
          - "{{ scanIpIds }}"
        scanListenerPortTcp: {{ scanListenerPortTcp }}
        scanListenerPortTcpSsl: {{ scanListenerPortTcpSsl }}
        shape: "{{ shape }}"
        sparseDiskgroupEnabled: {{ sparseDiskgroupEnabled }}
        sshPublicKeys:
          - "{{ sshPublicKeys }}"
        state: "{{ state }}"
        storageManagementType: "{{ storageManagementType }}"
        storageSizeGb: {{ storageSizeGb }}
        systemVersion: "{{ systemVersion }}"
        timeZone:
          id: "{{ id }}"
          version: "{{ version }}"
        vmBackupStorageType: "{{ vmBackupStorageType }}"
        vmFileSystemStorageType: "{{ vmFileSystemStorageType }}"
    - name: cloud_vm_cluster_id
      value: "{{ cloud_vm_cluster_id }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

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

Deletes a single VM Cluster.

```sql
DELETE FROM google.oracledatabase.cloud_vm_clusters
WHERE locations_id = '{{ locations_id }}' --required
AND cloud_vm_clusters_id = '{{ cloud_vm_clusters_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
